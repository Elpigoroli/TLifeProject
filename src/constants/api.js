import axios from 'axios';

// const mode = 'test';
// const mode = 'uat'
const mode = 'prd';
const apiVersion = 'v1.0';

const urlDev = ''
const urlPrd = ''
const urlUat = ''
const urlTest = ''

let baseURL;
if (mode === 'dev') {
  baseURL = `${urlDev}` + apiVersion + '/';
} else if (mode === 'uat') {
  baseURL = `${urlUat}` + apiVersion + '/';
} else if (mode === 'prd') {
  baseURL = `${urlPrd}` + apiVersion + '/';
  // baseURL = `${urlPrd}`
} else if (mode === 'test') {
  baseURL = urlTest;
}

export default axios.create({
  baseURL: baseURL,
  responseType: 'json',
  timeout: 30000,
});

export const auth = {
  'Content-Type': 'application/json',
  authorization: '',
};
export const uploadHead = {
  
};

