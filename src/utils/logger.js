function log(log) {
    function message(message) {
        const logMsg = `[${log}] : ${message}`;
        switch (log) {
            case 'INFO':
                console.info('ℹ️' + logMsg);
                break;

            case 'WARNING':
                console.warn("⚠️" + logMsg);
                break;

            case 'ERROR':
                console.error('❌' + logMsg);
                break;

            case 'SUCCESS':
                console.log('✅' + logMsg);
                break;
            default:
                console.log('📝' + logMsg);
        }
    }
    return message;
}

const info = log('INFO');
const warning = log('WARNING');
const error = log('ERROR');
const success = log('SUCCESS');

module.exports = { info, warning, error, success }
