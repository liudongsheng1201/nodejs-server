/**
 * 响应格式
 */
module.exports = class ToResponse {
    constructor(data, msg, code) {
        this.data = data;
        this.msg = msg;
        this.code = code;
    }
    toSuccess() {
        return {
            code: this.code || 200,
            msg: this.msg || '操作成功！',
            data: this.data
        }
    }
    toError() {
        return {
            code: this.code || 500,
            msg: this.msg || '操作失败！',
        }
    }
}