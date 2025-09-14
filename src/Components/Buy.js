import React, {useState} from 'react'
import {v4 as uuidv4} from 'uuid'


const sample = [
  {id:'p1',name:'Papa Le Moroho',price:40},
  {id:'p2',name:'Sesotho Beef Stew',price:70},
  {id:'p3',name:'Maluti Rooibos Tea',price:10},
  {id:'p4',name:'Morogo Salad',price:35},
  {id:'p5',name:'Mafeteng Milkshake',price:25},
]

export default function Buy({compact}){
  const [cart,setCart] = useState([])

  function add(p){
    setCart(c=>[...c,{...p,uid:uuidv4()}])
  }

  const total = cart.reduce((s,i)=>s+i.price,0)

  if(compact){
    return (
      <div>
        <div style={{display:'flex',flexDirection:'column',gap:6}}>
          {sample.map(p=>(
            <div key={p.id} style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <div>{p.name} <small style={{color:'var(--muted)'}}>M{p.price}</small></div>
              <button className="btn" onClick={()=>add(p)}>Add</button>
            </div>
          ))}
        </div>
        <div style={{marginTop:8}} className="badge">Total: M{total}</div>
      </div>
    )
  }

  return (
    <div>
      {sample.map(p=>(
        <div key={p.id} className="card" style={{marginBottom:8,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div>
            <strong>{p.name}</strong>
            <div style={{color:'var(--muted)'}}>Price: M{p.price}</div>
          </div>
          <div style={{display:'flex',gap:8,alignItems:'center'}}>
            <button className="btn" onClick={()=>add(p)}>Add to cart</button>
          </div>
        </div>
      ))}
      <Cart items={cart} />
    </div>
  )
}

function Cart({items}){
  const total = items.reduce((s,i)=>s+i.price,0)
  return (
    <div style={{marginTop:12}}>
      <h4>Shopping Cart ({items.length})</h4>
      {items.map(i=> <div key={i.uid} style={{color:'var(--muted)'}}>{i.name} - M{i.price}</div>)}
      <div style={{marginTop:8}} className="badge">Total: M{total}</div>
      <div style={{marginTop:8}}>
        <button className="btn" onClick={()=>alert('Checkout demo — integrate a payments API like Stripe or PayFast')}>Proceed to Checkout</button>
      </div>
    </div>
  )
}
