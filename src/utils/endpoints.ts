const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const GET_DISTRICT_DETAILS = `${BASE_URL}web/api/master/district`;
export const GET_CLUSTER_DETAILS = `${BASE_URL}web/api/master/cluster`;
export const GET_CLUSTER_LIST = `${BASE_URL}web/api/cluster/list`;
export const GET_REPORTS = `${BASE_URL}web/api/report/list`;
export const GET_SUCCESS_STORIES = `${BASE_URL}web/api/master/stories`;
export const GET_PROJECTS = `${BASE_URL}web/api/master/project`;
export const GET_BROCHURE = `${BASE_URL}web/api/master/brochure`;
export const GET_PARTNERS = `${BASE_URL}web/api/master/partner`;
export const GET_ST3_URL = `${BASE_URL}web/api/getS3Url`;
export const GET_OUTCOMES = `${BASE_URL}web/api/master/sub-indicator`;
export const GET_OUTPUTS = `${BASE_URL}web/api/master/sub-indicator`;
export const GET_INDICATOR_CSV = `${BASE_URL}web/api/indicator/download`;
export const GET_PROGRAMS = `${BASE_URL}web/api/master/programs`;



