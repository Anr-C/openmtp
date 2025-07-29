import { APP_NAME, APP_WEBSITE } from '../constants/meta';

const inviteViaEmailSubject = `适用于 macOS 的安卓文件传输工具 - OpenMTP`;

const inviteViaEmailBody = `还在使用昂贵、过时且问题频发的 macOS 安卓文件传输应用吗？%0D%0A 免费从 ${APP_WEBSITE} 下载“${APP_NAME}”，体验先进的 macOS 安卓文件传输应用。%0D%0A 安全、透明、开源，并且永久免费！`;

export const inviteViaEmail = `mailto:?Subject=${inviteViaEmailSubject}&Body=${inviteViaEmailBody}`;
