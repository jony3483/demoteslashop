import { getProductBySlug } from "@/actions";

import { redirect } from "next/navigation";
import { ProductForm } from "./ui/ProductForm";
import { Title } from "@/components";
import { getCategories } from '../../../../../actions/category/get-categories';






interface Props {
    params: {
        slug: string;
    }
}

export default async function productPage({params}: Props) {

    const { slug } = params;

    const [ product, categories ] = await Promise.all ([
        getProductBySlug(slug),
        getCategories() 
    ]);

    //todo: new
    if (!product && slug !== 'new') {
        redirect('/admin/products')
    }

    const title = (slug === 'new') ? 'Nuevo producto' : 'Editar Producto'

    return(
        <>
            <Title title= {title} />
            <ProductForm product={product ??{} } categories={ categories} />
        </>
    )
}