import { memo, useState, useTransition } from 'react'
import products from '../data.js'

const UseTransitionHook = () => {
    const [tab, setTab] = useState("home");
    const [isPending, startTransition] = useTransition();
    function switchTab(tab) {
        startTransition(() => {
            setTab(tab)
        })
    }

    function setStyles(thisTab) {
        return {
            backgroundColor: tab === thisTab ? "#5f3148" : "white",
            color: tab === thisTab ? "white" : "black"
        }
    }


    return (
        <div>
            <main>
                <nav>
                    <button onClick={() => switchTab("home")}
                        style={setStyles("home")}>
                        Home
                    </button>
                    <button onClick={() => switchTab("products")}
                        style={setStyles("products")}>
                        Products
                    </button>
                    <button onClick={() => switchTab("about")}
                        style={setStyles("about")}>
                        About
                    </button>
                </nav>
                <div>
                    {isPending && <h1>Loading...</h1>}
                    {tab === "home" && <h1>Home Tab</h1>}
                    {tab === "products" && <Products />}
                    {tab === "about" && <h1>About Page Tab</h1>}

                </div>
            </main>
        </div>
    )
}

const Products = memo(function () {
    let productList = products?.map((product) => (
        <SlowProduct key={product.id} product={product} />
    ))

    return (
        <>
            <h1>Product Page</h1>
            <ul>{productList}</ul>
        </>
    )
});

function SlowProduct({ product }) {
    setTimeout(() => { }, 1000)
    return <li>Product {product.name}</li>
}
export default UseTransitionHook
