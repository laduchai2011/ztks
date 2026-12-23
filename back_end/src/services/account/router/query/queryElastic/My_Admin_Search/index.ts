import elasticClient from '@src/connect/elastic';
import { My_Admin_Search_Body_Field } from '@src/data_struct/account/body';
import { getEnv } from '@src/mode';
import { myEnv } from '@src/mode/type';

const prefix = getEnv() === myEnv.Dev ? '_dev' : '';

export async function QueryElastic_My_Admin_Search(my_admin_search_body: My_Admin_Search_Body_Field) {
    console.log(1111111, my_admin_search_body);
    return await elasticClient.searchTemplate({
        index: `my_admin${prefix}`,
        id: `my_admin${prefix}_search`,
        params: my_admin_search_body,
    });
}
