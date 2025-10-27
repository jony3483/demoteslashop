import { getProductBySlug } from "@/actions";
import { ProductMobileSlideshow, ProductSlideshow, QuantitySelector, SizeSelector, StockLabel } from "@/components";
import { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { AddToCart } from "./ui/AddToCart";


interface Props {
    params: {
    //slug por identificador
        slug: string;
    };
}


export async function generateMetadata(
    { params }: Props,
    parent: ResolvingMetadata
): Promise<Metadata> {
         // read route params
        const slug = params.slug;

        // fetch data
        const product = await getProductBySlug(slug);

        // optionally access and extend (rather than replace) parent metadata
        // const previousImages = (await parent).openGraph?.images || []

        return {
            title: product?.title ?? "Producto no encontrado",
            description: product?.description ?? "",
            openGraph: {
                title: product?.title ?? "Producto no encontrado",
                description: product?.description ?? "",
                // images: [], // https://misitioweb.com/products/image.png
                images: [ `/products/${ product?.images[1] }`],
            },
        };
    }

export default async function ({ params }: Props) {
  // funcion de encontrar producto
  const { slug } = params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="mt-5 mb-20 grid grid-cols-1 md:grid-cols-3 gap-3">
      
                {/* slideshow*/}
        <div className="col-span-1 md:col-span-2">
                {/*mobile slishow*/}
            <ProductMobileSlideshow
                title={product.title}
                images={product.images}
                className="block md:hidden"
            />

                {/*desktop slideswhow*/}
            <ProductSlideshow
                title={ product.title }
                images= {product.images}
                className="hidden md:block"
            />
        </div>


            


                {/*detalles*/}
        <div className="col-span1 px-5">
            
            <StockLabel slug={ product.slug } />

            <h1 className="font-bold text-xl">
                {product.title}
            </h1>
            <p className="text-lg my-5">{product.price}</p>

            <AddToCart product={ product }/>


                {/*description*/}
            <h3 className="font-bold text-sm">Descripcion</h3>
            <p className="font-light">
                {product.description}
            </p>
        </div>
    </div>
  );
}
