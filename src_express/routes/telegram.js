const express=require('express');
const router=express.Router({mergeParams:true});


const telegram_create=require('../Provideers/Telegram');
const controller=require('../controller/telegram._controll');

router.post('/webhook/create_telegram/:token',telegram_create.create_boot)
router.post('/webhook/:token',controller.reception)



module.exports=router;

