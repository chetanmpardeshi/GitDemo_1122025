class APiUtilsPractice1{

    constructor(apiContext,loginPayload)
    {
        this.apiContext = apiContext;
        this.loginPayload = loginPayload;
    }

async getToken()
{
    const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data:this.loginPayload
        }
        )
       // expect(loginResponse.ok()).toBeTruthy();
        console.log("##############################");
        console.log("Login Reponse: " + loginResponse);
        const loginResJson = await loginResponse.json();
        const token = loginResJson.token;
    
         console.log("##############################");
        console.log("Token Generated: " + token);
        return token;
}

async CreateOrder(orderPayload)
{
    let response = {};
    response.token = await this.getToken();
        
    const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order", 
    {
        data:orderPayload,
        headers:{
            'Authorization':response.token,
            'Content-Type':'application/json'
        },
    })
    const orderResJson = await orderResponse.json();
    const orderId = orderResJson.orders[0];

     console.log("##############################");
    console.log("order id is .....: " +orderId);
    response.orderId=orderId;
    return response;
}

}
module.exports = {APiUtilsPractice1};