/* eslint-disable no-throw-literal */

import axios from 'axios';

import { StatusCodes } from 'http-status-codes';
import { capitalize } from 'inflection';

const instance = axios.create({
  headers: {
    Accept: 'application/json',
  },
});

instance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Auth not required for MVP
    return Promise.reject(error);
  }
);

function parseLinkHeader (response) {
  const link = response.headers?.link;
  if (link) {
    const linkRe = /<([^>]+)>; rel="([^"]+)"/g;
    const urls = {};
    let m;
    while ((m = linkRe.exec(link)) !== null) {
      const url = m[1];
      urls[m[2]] = url;
    }
    return urls;
  }
  return null;
}

function calculateLastPage (response, page) {
  const linkHeader = parseLinkHeader(response);
  let newLastPage = page;
  if (linkHeader?.last) {
    const match = linkHeader.last.match(/page=(\d+)/);
    newLastPage = parseInt(match[1], 10);
  } else if (linkHeader?.next) {
    newLastPage = page + 1;
  }
  return newLastPage;
}

function handleError (error) {
  const errors = {};
  if (error.response?.status === StatusCodes.UNPROCESSABLE_ENTITY) {
    for (const err of error.response.data.errors) {
      errors[err.path] ||= new Set();
      errors[err.path].add(err.message);
    }
    for (const key of Object.keys(errors)) {
      errors[key] = capitalize([...errors[key]].join(', '));
    }
  } else {
    errors._form = error.message;
  }
  throw errors;
}

const Api = {
  calculateLastPage,
  parseLinkHeader,
  assets: {
    create (data) {
      return instance.post('/api/assets', data);
    },
    upload (url, headers, file) {
      return instance.put(url, file, { headers });
    },
  },
  auth: {
    login (email, password) {
      return instance.post('/api/auth/login', { email, password })
        .catch((error) => {
          switch (error.response?.status) {
            case StatusCodes.NOT_FOUND:
            case StatusCodes.UNPROCESSABLE_ENTITY:
              throw { _form: 'Invalid email and/or password' };
            case StatusCodes.FORBIDDEN:
              throw { _form: 'Your account has been deactivated.' };
            default:
              throw { _form: error.message };
          }
        });
    },
    logout () {
      return instance.delete('/api/auth/logout');
    },
    register (data) {
      return instance.post('/api/auth/register', data).catch(handleError);
    },
  },
  invites: {
    index (page = 1) {
      return instance.get('/api/invites', { params: { page } });
    },
    create (data) {
      return instance.post('/api/invites', data).catch(handleError);
    },
    get (id) {
      return instance.get(`/api/invites/${id}`);
    },
    accept (id, data) {
      return instance.post(`/api/invites/${id}/accept`, data);
    },
    resend (id) {
      return instance.patch(`/api/invites/${id}/resend`);
    },
    revoke (id) {
      return instance.delete(`/api/invites/${id}`);
    },
  },
  passwords: {
    reset (email) {
      return instance.post('/api/passwords', { email }).catch((error) => {
        switch (error.response?.status) {
          case StatusCodes.NOT_FOUND:
            throw { email: 'Email not found.' };
          default:
            throw { _form: error.message };
        }
      });
    },
    get (token) {
      return instance.get(`/api/passwords/${token}`);
    },
    update (token, password) {
      return instance.patch(`/api/passwords/${token}`, { password }).catch(handleError);
    },
  },
  users: {
    index (page = 1) {
      return instance.get('/api/users', { params: { page } });
    },
    me () {
      return instance.get('/api/users/me');
    },
    get (id) {
      return instance.get(`/api/users/${id}`);
    },
    update (id, data) {
      return instance.patch(`/api/users/${id}`, data).catch(handleError);
    },
  },
  treatmentCenters: {
    index (page = 1) {
      return instance.get('/api/treatment-centers', { params: { page } });
    },
    create (data) {
      return instance.post('/api/treatment-centers', data).catch(handleError);
    },
    get (id) {
      return instance.get(`/api/treatment-centers/${id}`);
    },
    update (id, data) {
      return instance.patch(`/api/treatment-centers/${id}`, data).catch(handleError);
    },
  },
  clients: {
    create (data) {
      return instance.post('/api/clients', data).catch(handleError);
    },
    get (id) {
      return instance.get(`/api/clients/${id}`);
    },
    update (id, data) {
      return instance.patch(`/api/clients/${id}`, data).catch(handleError);
    },
  },
  applications: {
    index (page = 1, filters = {}) {
      return instance.get('/api/applications', { params: { page, ...filters } });
    },
    create (data) {
      return instance.post('/api/applications', data).catch(handleError);
    },
    get (id) {
      return instance.get(`/api/applications/${id}`);
    },
    update (id, data) {
      return instance.patch(`/api/applications/${id}`, data).catch(handleError);
    },
  },
  outreachWorkers: {
    create (data) {
      return instance.post('/api/outreach-workers', data).catch(handleError);
    },
  },
};

export default Api;
