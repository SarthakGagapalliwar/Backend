import express from 'express';
import { OrderController } from './orderController.js';
import { EmailService } from './emailService.js';
import { OrderService } from './orderService.js';
import { InventoryService } from './inventoryService.js';

const app = express();

app.use(express.json());

/*
* Dependency intitalization
*/

const orderService= new OrderService();

const emailService = new EmailService(orderService);
const inventoryService= new InventoryService()
// const orderService= new OrderService(emailService,inventoryService);
const orderController=new OrderController(orderService);

/*
Register listeners (subscribers)
*/
// we can use give direted emited gives this serivce to dirteted to the services

// orderService.on('order:created', (orderData)=>{
//     // console.log('event received: order:created',orderData);
//     emailService.sendEmail(orderData);
// });

orderService.on('order:created',(orderData)=>{
    inventoryService.updateInventory(orderData);
});


app.post("/orders",(req,res)=>orderController.create(req,res));

app.listen(4500,()=> console.log(`Server is listening on http://localhost:4500`))
