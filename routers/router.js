const express = require('express')
const router = express.Router()
const Product = require('../model/product_model')
const client = require('../client')

function generateKey(req){
    console.log('1',req.baseUrl)
    console.log('2',req.baseUrl.replace(/^\/+|\/+$/g,''))
    console.log('3',req.baseUrl.replace(/^\/+|\/+$/g,'').replace(/\//g,':'))


    const baseUrl = req.baseUrl
    .replace(/^\/+|\/+$/g, '')
    .replace(/\//g, ':');
    const params = req.query;
    console.info(params)
    console.log('4',Object.keys(params))
    console.log('5',Object.keys(params).sort())
    console.log('6',Object.keys(params).sort().map((key)=>`${key}=${params[key]}`))

    console.log(Object.keys(params).sort().map((key)=>`${key}=${params[key]}`).join('&'))

    const sortedParam = Object.keys(params).sort().map((key)=>`${key}=${params[key]}`).join('&')

    return sortedParam ? `${baseUrl}:${sortedParam}`:baseUrl

}

router.get('/',async(req,res)=>{
    const key = generateKey(req)

    const cachedProducts = await client.get(key);
    if(cachedProducts){
        console.log('====== CACHED HIT ========')
        return res.status(200).json(JSON.parse(cachedProducts));
    }
    console.log('====== CACHED MISSED ========')
    const query = {}
    if(req.query.category){
        query.category = req.query.category
    }
    const products = await Product.find(query)
    console.log('--- +++ --- +++ --- +++ ---- ++++')
    console.log(key)
    console.log('--- +++ --- +++ --- +++ ---- ++++')

    if(products.length){
        await client.set(key,JSON.stringify(products))
    }
    // await client.set()
    res.status(200).json(products)
})


module.exports = router