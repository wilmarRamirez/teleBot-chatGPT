class UrlBuilder {
  /**
   * Constructor de la clase UrlBuilder.
   * @param {string} baseUrl - La URL base de la API.
   * @example const builder = new UrlBuilder('https://api.example.com');
   */
  constructor(baseUrl) {
    this.baseUrl = baseUrl;
  }
  /**
   * Construye una URL para solicitudes GET con parámetros.
   * @param {object} params - Parámetros para construir la URL.
   * @param {string} params.reports - Nombre del recurso o reporte.
   * @param {object} params.params - Parámetros para la consulta.
   * @param {string} [params.app] - Nombre de la aplicación, opcional.
   * @returns {string} - URL construida para la solicitud GET.
   * @example const builder = new UrlBuilder('https://api.example.com');
   * const url = builder.buildGetParamsUrl({ reports: 'users', params: { fields: 'name', value: 'John' }, app: 'myApp' });
   */
  buildGetParamsUrl({ reports, params, app }) {
    if (/^\d+$/.test(params.value) && params.value.length > 15)
      return `${this.baseUrl}/${reports}?${app ? `app=${app}&` : ''}&where=${
        params.fields
      }==${BigInt(params.value)}`;

    return `${this.baseUrl}/${reports}?${app ? `app=${app}` : ''}&where=${
      params.fields
    }=="${params.value}"`;
  }

  buildParamsUrl({ reports, params, app }) {
    if (params?.value && params?.fields) {
      return this.buildGetParamsUrl({ reports, params, app });
    }
    return `${this.baseUrl}/${reports}${app ? `?app=${app}` : ''}`;
  }

  /**
   * Construye una URL para solicitudes GET.
   * @param {object} params - Parámetros para construir la URL.
   * @param {string} params.reports - Nombre del recurso o reporte.
   * @param {string} [params.ID] - ID del recurso, opcional.
   * @param {object} [params.params] - Parámetros adicionales para la consulta.
   * @param {string} [params.app] - Nombre de la aplicación, opcional.
   * @param {string} [params.condition] - es la condición del filtro, indicando que quieres registros.
   * @returns {string} - URL construida para la solicitud GET.
   * @example
   * const builder = new UrlBuilder('https://api.example.com');
   * const url = builder.buildGetUrl({ reports: 'users', ID: '123', app: 'myApp' });
   * console.log(url); // "https://api.example.com/users/123?app=myApp"
   */
  buildGetUrl({ reports, ID, params, app, condition }) {
    if (ID)
      return `${this.baseUrl}/${reports}/${ID}${app ? `?app=${app}` : ''}`;
    else if (condition)
      return `${this.baseUrl}/${reports}?${
        app ? `app=${app}&` : ''
      }&where=${condition}`;
    return this.buildGetParamsUrl({ reports, params, app });
  }

  /**
   * Construye una URL según el método HTTP especificado.
   * @param {object} params - Parámetros para construir la URL.
   * @param {string} params.method - Método HTTP ('get', 'post', etc.).
   * @param {string} params.reports - Nombre del recurso o reporte.
   * @param {string} [params.ID] - ID del recurso, opcional.
   * @param {object} [params.params] - Parámetros adicionales para la consulta.
   * @param {string} [params.app] - Nombre de la aplicación, opcional.
   * @param {string} [params.condition] - es la condición del filtro, indicando que quieres registros.
   * @returns {string} - URL construida según el método HTTP.
   * @example
   * const builder = new UrlBuilder('https://api.example.com');
   * const url = builder.buildUrl({ method: 'post', reports: 'users', app: 'myApp' });
   * console.log(url); // "https://api.example.com/users?app=myApp"
   */
  buildUrl({ method, reports, ID, params, app, condition }) {
    switch (method) {
    case 'get':
      return this.buildGetUrl({ reports, ID, params, app, condition });
    case 'post':
      return `${this.baseUrl}/${reports}${app ? `?app=${app}` : ''}`;
    default:
      return `${this.baseUrl}/${reports}/${ID}${app ? `?app=${app}` : ''}`;
    }
  }
}

export { UrlBuilder };
