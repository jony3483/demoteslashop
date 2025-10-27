
import { getOrderById } from "@/actions/order/get-order-by-id";
import {Title } from "@/components";

import { currencyFormat } from "@/utils";
import clsx from "clsx";
import Image from "next/image";

import { redirect } from "next/navigation";
import { IoCardOutline } from "react-icons/io5";






interface Props {
    params: {
        id: string;
    };
}

export default async function OrderByIdPage( { params }: Props ) {

    const { id } = params;

    //todo: verificar si el id es del usuario identificado
    const {ok, order} = await getOrderById(id);

    if(!ok){
        redirect('/')
    }
     
    const address = order!.OrderAddress;


    return (
        <div className="flex justify-center items-center mb-72 px-10 sm:px-0">
            <div className="flex flex-col w-[1000px]">
            
                <Title title={`Orden #${ id.split('-').at(-1) }`}/>


                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">

                            {/*carrito*/}
                        <div className="flex flex-col mt-5">
                            <div className={
                                clsx(
                                    "flex items-center rounded-lg py-2 px-3.5 text-xs font-bold text-white mb-5",
                                    {
                                        'bg-red-500': !order!.isPaid,
                                        'bg-green-500': order!.isPaid,
                                    }
                                )
                            } >
                                <IoCardOutline size={30}/>
                              {/*  <span className="mx-2">Pendiente de pago</span> */}
                                <span className="mx-2">
                                    {
                                        order?.isPaid ? 'Pagada': 'No pagada'
                                    } 
                                </span>
                            </div>
                        

                                {/*items / del carrito*/}
                            {
                                order!.OrderItem.map( item => (
                                    <div key={item.product.slug + '-'+item.size} className="flex mb-5">
                                            <Image
                                                src={`/products/${item.product.ProductImage[0].url}`}
                                                width={100}
                                                height={100}
                                                style={{
                                                    width: '100px',
                                                    height: '100px'
                                                }}
                                                alt={item.product.title}
                                                className="mr-5 rounded"
                                            />

                                            <div>
                                                <p>{item.product.title}</p>
                                                <p>{item.price} x {item.quantity}</p>
                                                <p className="font-bold">Subtotal: { currencyFormat ( item.price * item.quantity)  }  </p>
                                            </div>
                                    </div>
                                ))
                            }
                        </div>


                                    {/*CHECOUT* - resumen de la orden o compra*/}
                        <div className="bg-white rounded-xl shadow-xl p-7">
                            
                            <h2 className="text-2xl mb-2">Direccion de entrega</h2>
                            <div className="mb-10">
                                <p className="text-xl">
                                    {address!.firstName} {address!.lastName} 
                                </p>
                                <p>{address!.address}</p>
                                <p>{address!.address2}</p>
                                <p>{address!.city}</p>
                                <p>{address!.postalCode}5</p>
                                <p>{address!.phone}</p>
                            </div>

                            {/*divider*/}
                            <div className="w-full h-0.5 rounded bg-gray-200 mb-10"/>



                            <div className="grid grid-cols-2">
                                <span>No. Productos</span>
                                <span className="text-right">3 articulos</span>

                                <span>Sub Total</span>
                                <span className="text-right">$ 100</span>

                                <span>Impuesto (19%)</span>
                                <span className="text-right">$100</span>

                                <span className="mt-5 text-2xl">Total:</span>
                                <span className="mt-5 text-2xl text-right">200</span>
                            </div>

                            <div className="mt-5 mb-2 w-full">

                                <div className={
                                    clsx(
                                        "flex items-center rounded-lg py-2 px-3.5 text-xs font-bold text-white mb-5",
                                            {
                                                'bg-red-500': false,
                                                'bg-green-500': true,
                                            }
                                    )
                                } >
                                    <IoCardOutline size={30}/>
                                    {/*  <span className="mx-2">Pendiente de pago</span> */}
                                    <span className="mx-2">Pagada</span>
                                </div>

                            </div>

                               


                        </div>

                           

                </div>

            </div>
        </div>
    )
} 