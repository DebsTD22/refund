import { Button } from "./Button"
import leftSvg from "../assets/left.svg"
import rightSvg from "../assets/right.svg"

type Props = {
    current: number
    total: number
    onNext: () => void
    onPrevius: () => void
}

export function Pagination({current, total, onNext, onPrevius}: Props){
    return(
        <div className="flex flex-1 justify-center items-center gap-2">

            <Button variant="iconSmall" onClick={onPrevius} disabled={current === 1}>
                <img src={leftSvg} alt="Ícone de voltar" />
            </Button>

            <span className="text-sm text-gray-200">
                {current}/{total}
            </span>

            <Button variant="iconSmall" onClick={onNext} disabled={current === total}>
                <img src={rightSvg} alt="Ícone de avançar" />
            </Button>
        </div>
    )
}