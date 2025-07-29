import React, { PureComponent, Fragment } from 'react';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import ListItemText from '@material-ui/core/ListItemText';
import FileCopyIcon from '@material-ui/icons/FileCopy';
import TouchAppIcon from '@material-ui/icons/TouchApp';
import AttachFileIcon from '@material-ui/icons/AttachFile';
import SendIcon from '@material-ui/icons/Send';
import UsbIcon from '@material-ui/icons/Usb';
import EmailIcon from '@material-ui/icons/Email';
import Button from '@material-ui/core/Button';
import { DEVICES_LABEL } from '../../../constants';
import { DEVICE_TYPE } from '../../../enums';

export default class GenerateErrorReportBody extends PureComponent {
  render() {
    const {
      styles,
      zippedLogFileBaseName,
      mailTo,
      mailToInstructions,
      AUTHOR_EMAIL,
      onGenerateErrorLogs,
    } = this.props;

    return (
      <Fragment>
        <List>
          <ListItem>
            <ListItemIcon>
              <UsbIcon />
            </ListItemIcon>
            <ListItemText
              primary={`解锁您的${
                DEVICES_LABEL[DEVICE_TYPE.mtp]
              }，并通过 USB 将其连接到您的${
                DEVICES_LABEL[DEVICE_TYPE.local]
              }`}
            />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <FileCopyIcon />
            </ListItemIcon>
            <ListItemText primary="开启“文件传输”模式" />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <TouchAppIcon />
            </ListItemIcon>
            <ListItemText
              primary="点击下方的“发送错误日志”按钮"
              secondary="这将打开您的默认邮件客户端"
            />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <AttachFileIcon />
            </ListItemIcon>
            <ListItemText
              primary="将生成的错误日志文件附加到邮件中"
              secondary={`请在桌面文件夹中查找 ${zippedLogFileBaseName}`}
            />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <SendIcon />
            </ListItemIcon>
            <ListItemText primary="发送邮件" />
          </ListItem>
        </List>
        <Button
          variant="outlined"
          color="primary"
          className={styles.generateLogsBtn}
          onClick={onGenerateErrorLogs}
        >
          发送错误日志
        </Button>
        <List component="div">
          <ListItem>
            <ListItemIcon>
              <EmailIcon />
            </ListItemIcon>
            <a
              href={`${mailTo} ${mailToInstructions}`}
              className={styles.emailId}
            >
              {AUTHOR_EMAIL}
            </a>
          </ListItem>
        </List>
      </Fragment>
    );
  }
}
