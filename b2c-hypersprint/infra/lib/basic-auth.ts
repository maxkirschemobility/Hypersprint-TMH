/**
 * CloudFront-Function (viewer-request): HTTP Basic Auth plus Next.js-Export-Routing.
 * Zugangsdaten stehen base64-kodiert im Funktionscode (sichtbar in der AWS-Konsole);
 * das genügt für einen einfachen Passwortschutz, nicht für sensible Daten.
 */
export function basicAuthFunctionCode(username: string, password: string): string {
  const expected = 'Basic ' + Buffer.from(`${username}:${password}`).toString('base64');
  return `function handler(event) {
  var request = event.request;
  var auth = request.headers.authorization;
  if (!auth || auth.value !== ${JSON.stringify(expected)}) {
    return {
      statusCode: 401,
      statusDescription: 'Unauthorized',
      headers: { 'www-authenticate': { value: 'Basic realm="TMHE hyperSPRINT"' } },
    };
  }
  var uri = request.uri;
  if (uri.indexOf('/api/') === 0) {
    return request;
  }
  if (uri.charAt(uri.length - 1) === '/') {
    request.uri = uri + 'index.html';
  } else if (uri.indexOf('.', uri.lastIndexOf('/')) === -1) {
    request.uri = uri + '/index.html';
  }
  return request;
}
`;
}
