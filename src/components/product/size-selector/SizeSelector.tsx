import { Size } from "@/interfaces"
import clsx from "clsx";


// creamos la inteface y exportamos el size de interface donde dejamos establecido
interface Props {
    selectedSize?: Size;
    availableSizes: Size[];// lo que vamos a rrecibir como estring ['sx','m','l','xl','xxl']

    onSizeChanged: ( size: Size) => void;
}


// cuando es componente rafc cuando es pagina function y exportarlo a la pagina de product/slug


//desectruturamos las taalas
export const SizeSelector = ( { selectedSize, availableSizes, onSizeChanged }: Props) => {

  return (
    <div className="my-5 ">
        <h3 className="font-bold mb-4">Tallas disponibles</h3>

        <div className="flex">

            {
                availableSizes.map( size => (
                    <button
                        key={ size }
                        onClick={ () => onSizeChanged(size) }
                        className={
                            clsx(
                                "mx-2 hover:underline text-lg",
                                {
                                    'underline': size === selectedSize
                                }
                            )
                        }
                    >
                        {size}
                    </button>
                ) )
            }

        </div>
    </div>
  )
}
