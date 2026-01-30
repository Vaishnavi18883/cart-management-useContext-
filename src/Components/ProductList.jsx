import React from 'react'
import Productcart from './Productcart'

function ProductList() {
    const products = [
    { id: 1, name: 'Nike Shoes', price: 2500, image: 'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto/e783e052-9360-4afb-adb8-c4e9c0f5db07/NIKE+AIR+MAX+NUAXIS.png' },
    { id: 2, name: 'Adidas Hoodie', price: 1800, image: 'https://assets-jiocdn.ajio.com/medias/sys_master/root/20240523/WjGE/664f5e4c05ac7d77bb73d7e1/-473Wx593H-410353232-legendink-MODEL.jpg' },
    { id: 3, name: 'Puma Cap', price: 600, image: 'https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_600,h_600/global/025970/01/fnd/IND/fmt/png/WARDROBE-Essentials-Dad-Cap' },
  ];

  return (
    <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginTop: '20px' }}>
        {products.map((p)=>(
            <Productcart key={p.id} product = {p}/>
        ))}



    </div>
  )
}

export default ProductList