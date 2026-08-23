export class APIUtils{
    
    apicontext:any;
    loginpayload:string;

    constructor(apicontext:any,loginpayload:string){
        this.apicontext = apicontext;
        this.loginpayload = loginpayload;
    }

    async getToken(){

        const loginresponse = await this.apicontext.post("https://rahulshettyacademy.com/api/ecom/auth/login",

        {   
            data:this.loginpayload
        })
        const loginresponsejson = await loginresponse.json();
        const token = await loginresponsejson.token;
        return token;
    }

    async createorder(orderpayload:string){
        let response = {token:String, orderid:String};
        response.token = await this.getToken();
        const oderresponse = await this.apicontext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
                {
                    data:orderpayload,
                    headers:{
                        'Authorization' : response.token,
                        'Content-Type' : 'application/json' 
                    }
                }
            )
            
            const orderresponsejson = await oderresponse.json();
            const orderid = await orderresponsejson.orders[0];
            response.orderid = orderid;
            return response;
    }
    
}