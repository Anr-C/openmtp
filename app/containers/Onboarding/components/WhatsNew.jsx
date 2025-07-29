import React, { PureComponent } from 'react';
import { withStyles } from '@material-ui/core/styles';
import Typography from '@material-ui/core/Typography';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import ListItemText from '@material-ui/core/ListItemText';
import SystemUpdate from '@material-ui/icons/SystemUpdate';
import CheckCircleIcon from '@material-ui/icons/CheckCircle';
import NewReleasesIcon from '@material-ui/icons/NewReleases';
import { styles } from '../styles/WhatsNew';
import { APP_NAME, APP_VERSION } from '../../../constants/meta';
import { isKalamModeSupported } from '../../../helpers/binaries';
import { MTP_MODE } from '../../../enums';

class WhatsNew extends PureComponent {
  render() {
    const isKalamModeDisabled = !isKalamModeSupported();
    const { classes: styles, hideTitle } = this.props;

    return (
      <div className={styles.root}>
        {hideTitle ? null : (
          <Typography
            variant="body1"
            className={styles.title}
            color="secondary"
          >
            {APP_NAME}-{APP_VERSION} 的更新内容
          </Typography>
        )}

        <List>
          <ListItem>
            <ListItemIcon>
              <CheckCircleIcon htmlColor="#4caf50" />
            </ListItemIcon>
            <ListItemText
              primary="增加对 macOS 27 Golden Gate 的支持"
              secondary="修复在 macOS 27 Golden Gate 上启动时崩溃的问题"
            />
          </ListItem>

          <ListItem>
            <ListItemIcon>
              <NewReleasesIcon htmlColor="#ff9800" />
            </ListItemIcon>
            <ListItemText
              primary={`新一代 ${APP_NAME} 即将到来`}
              secondary="一项包含全新功能、且在整体稳定性和性能上有大幅提升的重大升级正在开发中，即将推出。敬请期待，感谢大家的一路支持！"
            />
          </ListItem>

          {isKalamModeDisabled && (
            <ListItem>
              <ListItemIcon>
                <SystemUpdate htmlColor="#fa4d0a" />
              </ListItemIcon>
              <ListItemText
                primary={`我们现已正式停止在 macOS 10.13 (OS X High Sierra) 及更低版本上对 '${MTP_MODE.kalam}' 内核的支持`}
                secondary={`不过，'${MTP_MODE.legacy}' MTP 模式将继续在这些旧机器上运行`}
              />
            </ListItem>
          )}
        </List>
      </div>
    );
  }
}

export default withStyles(styles)(WhatsNew);