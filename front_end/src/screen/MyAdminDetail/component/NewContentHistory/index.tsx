import { FC, memo, useState } from 'react';
import style from './style.module.scss';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@src/redux';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Link from '@tiptap/extension-link';
import TextAlign from '@tiptap/extension-text-align';
import { My_Admin_Field, My_Admin_Status_Type } from '@src/data_struct/account';
import { set__new_content } from '@src/redux/slice/My_Admin_Detail';

const status_label: Record<My_Admin_Status_Type, string> = {
    invited: 'Đã mời',
    cancel_invited: 'Hủy lời mời',
    joined: 'Đã tham gia',
    refused: 'Đã từ chối',
    required_leave: 'Yêu cầu rời đi',
    required_resignation: 'Xin nghỉ việc',
    leaved: 'Đã rời đi',
};

const NewContentHistory: FC<{ my_admin: My_Admin_Field }> = ({ my_admin }) => {
    const dispatch = useDispatch<AppDispatch>();

    const new_content: string = useSelector((state: RootState) => state.My_Admin_Detail_Slice.new_content);
    const next_status: My_Admin_Status_Type | null = useSelector(
        (state: RootState) => state.My_Admin_Detail_Slice.next_status
    );

    const [has_content, set__has_content] = useState(false);
    const [, set__revision] = useState(0);

    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                heading: {
                    levels: [2, 3],
                },
            }),
            Underline,
            Link.configure({
                openOnClick: false,
                autolink: true,
                linkOnPaste: true,
                HTMLAttributes: {
                    target: '_blank',
                    rel: 'noopener noreferrer',
                },
            }),
            TextAlign.configure({
                types: ['heading', 'paragraph'],
            }),
        ],
        content: new_content,
        editorProps: {
            attributes: {
                class: style.editor_content,
                spellcheck: 'true',
            },
        },
        onUpdate: ({ editor }) => {
            set__has_content(!editor.isEmpty);
        },
        onSelectionUpdate: () => {
            set__revision((prev) => prev + 1);
        },
    });

    const handleSubmit = () => {
        if (!editor || editor.isEmpty) return;

        const content = editor.getHTML();

        // onSubmit?.(content);
        dispatch(set__new_content(content));

        // editor.commands.clearContent();
        set__has_content(false);
    };

    const handleLink = () => {
        if (!editor) return;

        const previousUrl = editor.getAttributes('link').href;

        const url = window.prompt('Nhập đường dẫn liên kết:', previousUrl || '');

        if (url === null) return;

        if (!url.trim()) {
            editor.chain().focus().extendMarkRange('link').unsetLink().run();
            return;
        }

        const normalizedUrl = /^https?:\/\//i.test(url) ? url : `https://${url}`;

        editor
            .chain()
            .focus()
            .extendMarkRange('link')
            .setLink({
                href: normalizedUrl,
            })
            .run();
    };

    if (!editor) return null;

    if (!next_status) return null;

    return (
        <section className={style.parent}>
            <div className={style.header}>Cập nhật nội dung trạng thái</div>

            <div className={style.content}>
                <div className={style.current_status}>
                    <span>Trạng thái hiện tại</span>
                    <strong>{status_label[my_admin.status]}</strong>
                </div>

                <div className={style.item}>
                    <span>Nội dung giải thích</span>

                    <div className={style.editor}>
                        <div className={style.toolbar}>
                            <button
                                type="button"
                                title="In đậm"
                                className={editor.isActive('bold') ? style.active : ''}
                                onClick={() => editor.chain().focus().toggleBold().run()}
                            >
                                <strong>B</strong>
                            </button>

                            <button
                                type="button"
                                title="In nghiêng"
                                className={editor.isActive('italic') ? style.active : ''}
                                onClick={() => editor.chain().focus().toggleItalic().run()}
                            >
                                <i>I</i>
                            </button>

                            <button
                                type="button"
                                title="Gạch chân"
                                className={editor.isActive('underline') ? style.active : ''}
                                onClick={() => editor.chain().focus().toggleUnderline().run()}
                            >
                                <u>U</u>
                            </button>

                            <div className={style.separator} />

                            <button
                                type="button"
                                title="Tiêu đề H2"
                                className={editor.isActive('heading', { level: 2 }) ? style.active : ''}
                                onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                            >
                                H2
                            </button>

                            <button
                                type="button"
                                title="Tiêu đề H3"
                                className={editor.isActive('heading', { level: 3 }) ? style.active : ''}
                                onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
                            >
                                H3
                            </button>

                            <div className={style.separator} />

                            <button
                                type="button"
                                title="Danh sách"
                                className={editor.isActive('bulletList') ? style.active : ''}
                                onClick={() => editor.chain().focus().toggleBulletList().run()}
                            >
                                <i className="fa-solid fa-list-ul" />
                            </button>

                            <button
                                type="button"
                                title="Danh sách đánh số"
                                className={editor.isActive('orderedList') ? style.active : ''}
                                onClick={() => editor.chain().focus().toggleOrderedList().run()}
                            >
                                <i className="fa-solid fa-list-ol" />
                            </button>

                            <div className={style.separator} />

                            <button
                                type="button"
                                title="Căn trái"
                                className={editor.isActive({ textAlign: 'left' }) ? style.active : ''}
                                onClick={() => editor.chain().focus().setTextAlign('left').run()}
                            >
                                <i className="fa-solid fa-align-left" />
                            </button>

                            <button
                                type="button"
                                title="Căn giữa"
                                className={editor.isActive({ textAlign: 'center' }) ? style.active : ''}
                                onClick={() => editor.chain().focus().setTextAlign('center').run()}
                            >
                                <i className="fa-solid fa-align-center" />
                            </button>

                            <button
                                type="button"
                                title="Căn phải"
                                className={editor.isActive({ textAlign: 'right' }) ? style.active : ''}
                                onClick={() => editor.chain().focus().setTextAlign('right').run()}
                            >
                                <i className="fa-solid fa-align-right" />
                            </button>

                            <div className={style.separator} />

                            <button
                                type="button"
                                title="Chèn liên kết"
                                className={editor.isActive('link') ? style.active : ''}
                                onClick={handleLink}
                            >
                                <i className="fa-solid fa-link" />
                            </button>

                            <button
                                type="button"
                                title="Xóa định dạng"
                                onClick={() => editor.chain().focus().clearNodes().unsetAllMarks().run()}
                            >
                                <i className="fa-solid fa-eraser" />
                            </button>
                        </div>

                        <EditorContent editor={editor} />
                    </div>
                </div>

                <div className={style.actions}>
                    <button
                        type="button"
                        onClick={() => {
                            editor.commands.clearContent();
                            set__has_content(false);
                        }}
                        disabled={!has_content}
                    >
                        Xóa nội dung
                    </button>

                    <button type="button" onClick={handleSubmit} disabled={!has_content}>
                        Xác nhận nội dung
                    </button>
                </div>
            </div>
        </section>
    );
};

export default memo(NewContentHistory);
