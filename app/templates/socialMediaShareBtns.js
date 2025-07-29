import { APP_DESC, APP_NAME, APP_WEBSITE } from '../constants/meta';

const twitterShareText = `还在使用昂贵、过时且问题频发的 macOS 安卓文件传输应用吗？

获取 @ganeshrvel 开发的“${APP_DESC}”。
安全、透明、开源，并且永久免费！

`;

export const twitterShareUrl = `http://twitter.com/share?text=${encodeURIComponent(
  twitterShareText
)}&hashtags=${APP_NAME},AndroidFileTransfer,macOS&url=${APP_WEBSITE}`;

export const fbShareUrl = `http://www.facebook.com/sharer/sharer.php?u=${APP_WEBSITE}`;

const redditShareText = `还在使用昂贵、过时且问题频发的 macOS 安卓文件传输应用吗？获取 /u/ganeshrnet 开发的“${APP_DESC}”。安全、透明、开源，并且永久免费！`;

export const redditShareUrl = `http://www.reddit.com/submit?url=${APP_WEBSITE}&title=${encodeURIComponent(
  redditShareText
)}`;
