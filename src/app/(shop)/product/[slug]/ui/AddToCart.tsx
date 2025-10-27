
'use client';

import { QuantitySelector, SizeSelector } from "@/components";
import type { CartProduct, Product, Size } from "@/interfaces";
import { useCartStore } from "@/store";
import { useState } from "react";



interface Props {
    product: Product;
}


export const AddToCart = ({product}:Props) => {

    const addProductToCart = useCartStore( state => state.addProductTocart);

    const [size, setSize] = useState<Size|undefined>();
    const [quantity, setQuantity] = useState<number>(1);
    const [posted, setPosted] = useState(false);

    const addToCart = () => {
        setPosted(true)

        if(!size) return;

        const cartProduct:  CartProduct = {
            id: product.id,
            slug: product.slug,
            title: product.title,
            price: product.price,
            quantity: quantity,
            size: size,
            image: product.images[0]
        }

        addProductToCart(cartProduct);
        setPosted(false);
        setQuantity(1);
        setSize(undefined);
    }

    return (
        <>
        {
            posted && !size && (
                <span className="mt-2 text-red-500">
                    debe de selecionar una talla
                </span>
            )
        }
            
            {/* selector de tallas / exportamos componente SizeSelector de  product/sizeselector/SizeSelector*/}
            <SizeSelector
                selectedSize={ size }
                availableSizes={ product.sizes }
                onSizeChanged={setSize}
            />


            {/*selector de cantidad*/}
            <QuantitySelector
                quantity={quantity}
                onQuantityChanged={setQuantity}
            />


                {/*button*/}
            <button 
                onClick={ addToCart}
                className="bg-blue-700 text-white rounded-md p-2 transition-all hover:bg-blue-500 my-5">
                Agregar al carrito
            </button>
        </>
        
    )
}


