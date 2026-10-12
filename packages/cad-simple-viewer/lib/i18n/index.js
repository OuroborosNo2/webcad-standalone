import { AcEdCommandStack } from '../editor';
import { AcApI18n } from './AcApI18n';
import csCommand from './cs/command';
import csJig from './cs/jig';
import csMain from './cs/main';
import enCommand from './en/command';
import enJig from './en/jig';
import enMain from './en/main';
import trCommand from './tr/command';
import trJig from './tr/jig';
import trMain from './tr/main';
import zhCommand from './zh/command';
import zhJig from './zh/jig';
import zhMain from './zh/main';
// Register core locale messages
AcApI18n.mergeLocaleMessage('en', {
    command: enCommand,
    jig: enJig,
    main: enMain
});
AcApI18n.mergeLocaleMessage('zh', {
    command: zhCommand,
    jig: zhJig,
    main: zhMain
});
AcApI18n.mergeLocaleMessage('tr', {
    command: trCommand,
    jig: trJig,
    main: trMain
});
AcApI18n.mergeLocaleMessage('cs', {
    command: csCommand,
    jig: csJig,
    main: csMain
});
export var cmdDescription = function (groupName, cmdName) {
    var key = "command.".concat(groupName, ".").concat(cmdName);
    return AcApI18n.t(key);
};
export var sysCmdDescription = function (name) {
    return cmdDescription(AcEdCommandStack.SYSTEMT_COMMAND_GROUP_NAME, name);
};
export var userCmdDescription = function (name) {
    return cmdDescription(AcEdCommandStack.DEFAUT_COMMAND_GROUP_NAME, name);
};
export { AcApI18n };
//# sourceMappingURL=index.js.map