
module.exports = class practice1{
    constructor(apicontext, loginpayload){
        this.apicontext = apicontext
        this.loginpayload = loginpayload
    }

    async login(){
        const loginresponse = await this.apicontext.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login",
            {
                data:this.loginpayload
            }
        );

        const jsonloginresponse = await loginresponse.json();
        const token = await jsonloginresponse.token;
        return token;
    };

}