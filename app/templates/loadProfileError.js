import { APP_NAME, APP_VERSION, AUTHOR_EMAIL } from '../constants/meta';

export const loadProfileErrorHtml = `
          <html lang="zh-CN">
          <body>
            <h3>无法加载配置文件。请重启应用。</h3>
            <p>如果问题仍然存在，请联系开发者。</p>
            <a href="mailto:${AUTHOR_EMAIL}?Subject=无法加载配置文件&Body=${APP_NAME} - ${APP_VERSION}">${AUTHOR_EMAIL}</a>
          </body>
        </html>
      `;
