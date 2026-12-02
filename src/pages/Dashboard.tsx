import { Input } from "../componentes/Input"
import { useState } from "react"
import { Button } from "../componentes/Button"
import { RefundItem } from "../componentes/RefundItem"
import { CATEGORIES } from "../utils/categories"
import { formatCurrency } from "../utils/formatCurrency"
import { Pagination } from "../componentes/Pagination"
import type { RefundItemProps } from "../componentes/RefundItem"

import searchSvg from "../assets/search.svg"

const REFUND_EXAMPLE = {
    id: "123",
    name: "Débora",
    category: "Transporte",
    amount: formatCurrency(34.5).replace("R$", ""),
    categoryImg: CATEGORIES["transport"].icon,
}

export function Dashboard(){
    
    const [name, setName] = useState("")
    const [page, setPage] = useState(1)
    const [totalOfPage, setTotalOfPage] = useState(10)
    const [refunds, setRefunds] = useState<RefundItemProps[]>([REFUND_EXAMPLE])

    function fetchRefunds(e: React.SubmitEvent<HTMLFormElement>){
        
        e.preventDefault()

        console.log(name)
    }

    function handlePagination(action: "next" | "previous"){
        setPage((prevPage) => {
            if(action === "next" && prevPage < totalOfPage){
                return prevPage + 1
            }

            if(action === "previous" && prevPage > 1){
                return prevPage - 1
            }

            return prevPage
        })
    }

    return(
        <div className="bg-gray-500 rounded-xl p-10 md:min-w-3xl">
            <h1 className="text-gray-100 font-bold text-xl flex-1">Solicitações</h1>
            
            <form onSubmit={fetchRefunds}
                className="flex flex-1 items-center justify-between pb-6 
                border-b border-b-gray-400 md:flex-row gap-2 mt-6"
            >
                <Input placeholder="Pesquisar pelo nome" onChange={(e) => setName(e.target.value)}></Input>

                <Button type="submit" variant="icon">
                    <img src={searchSvg} alt="Ícone de pesquisar" />
                </Button>
            </form>

            <div className="my-6 flex flex-col gap-4 max-h-85.5 overflow-y-scroll">
                {
                    refunds.map((item) => (
                        <RefundItem key={item.id} data={REFUND_EXAMPLE} href={`/refund/${item.id}`}></RefundItem>
                    ))
                }
            </div>

            <Pagination 
                current={page} 
                total={totalOfPage} 
                onNext={() => handlePagination("next")} 
                onPrevius={() => handlePagination("previous")}
            ></Pagination> 

        </div>
    )
}