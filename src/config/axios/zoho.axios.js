import { ZOHO_URL } from '#config/environment.config';
import axios from 'axios';
import { utils } from '#utils/index';

// Configuración de la instancia
const apiZohoInstance = axios.create({
  baseURL: ZOHO_URL,
  timeout: 45000,
});

// Interceptor de solicitud para procesar la URL
apiZohoInstance.interceptors.request.use((config) => {
  const { method, params, ID, reports, app, condition } = config;
  const apiUrl = new utils.UrlBuilder(ZOHO_URL);
  config.url = apiUrl.buildUrl({ method, reports, ID, params, app, condition });
  return config;
});

/**
 * Función para interactuar con la API de Zoho.
 * @param {object} params - Parámetros de la solicitud.
 * @param {string} params.method - Método HTTP a utilizar (por ejemplo, 'POST', 'PATCH', 'GET').
 * @param {string} params.reports - Nombre del reporte o recurso.
 * @param {string} [params.ID=''] - ID del recurso, opcional.
 * @param {object} [params.params={}] - Parámetros adicionales para la consulta (por ejemplo, campos de filtro), opcional.
 * @param {object} [params.data={}] - Datos a enviar en el cuerpo de la petición, opcional.
 * @param {string} [params.app=''] - Nombre de la aplicación, opcional.
 * @param {string} [params.condition=''] - es la condición del filtro, indicando que quieres registros, opcional.
 * @returns {Promise<object>} - Promesa que resuelve con la respuesta de la API.
 * @example await apiZoho({ method: 'GET', reports: 'products' });
 */
const apiZoho = async ({
  method,
  reports,
  ID,
  params = {},
  data,
  app,
  condition,
}) => {
  const { fields, value } = params;
  const response = await apiZohoInstance.request({
    method,
    reports,
    ID,
    params: fields && value ? { fields, value } : {},
    data,
    app,
    condition,
  });

  return response.data;
};

export const api = { apiZoho };
