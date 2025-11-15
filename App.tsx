
import React, { useState, useCallback } from 'react';
import Display from './components/Display';
import Button from './components/Button';
import History from './components/History';

const BrandLogo: React.FC = () => (
    <div className="text-center my-4 md:my-6">
        <h1 className="text-3xl sm:text-4xl font-bold text-white">
            Gemini <span className="text-orange-400">Calculatrix</span>
        </h1>
        <p className="text-slate-400 mt-1">A Scientific Calculator</p>
    </div>
);

const App: React.FC = () => {
    const [displayValue, setDisplayValue] = useState<string>('0');
    const [firstOperand, setFirstOperand] = useState<number | null>(null);
    const [operator, setOperator] = useState<string | null>(null);
    const [waitingForSecondOperand, setWaitingForSecondOperand] = useState<boolean>(false);
    const [history, setHistory] = useState<string[]>([]);

    const formatNumber = (num: number): string => {
        if (Number.isNaN(num) || !Number.isFinite(num)) {
            return 'Error';
        }
        const str = String(num);
        if (str.length > 15) {
            return num.toPrecision(10);
        }
        return str;
    };

    const performCalculation = (first: number, second: number, op: string): number | 'Error' => {
        switch (op) {
            case '+': return first + second;
            case '-': return first - second;
            case '*': return first * second;
            case '/':
                if (second === 0) return 'Error';
                return first / second;
            default: return second;
        }
    };

    const resetCalculator = useCallback(() => {
        setDisplayValue('0');
        setFirstOperand(null);
        setOperator(null);
        setWaitingForSecondOperand(false);
    }, []);

    const handleClick = (label: string) => {
        if (displayValue === 'Error') {
             resetCalculator();
             if(label !== 'C') return;
        }

        switch (label) {
            case '0':
            case '1':
            case '2':
            case '3':
            case '4':
            case '5':
            case '6':
            case '7':
            case '8':
            case '9':
                if (waitingForSecondOperand) {
                    setDisplayValue(label);
                    setWaitingForSecondOperand(false);
                } else {
                    if (displayValue.length >= 15) return;
                    setDisplayValue(displayValue === '0' ? label : displayValue + label);
                }
                break;
            
            case '.':
                if (waitingForSecondOperand) {
                    setDisplayValue('0.');
                    setWaitingForSecondOperand(false);
                } else if (!displayValue.includes('.')) {
                    setDisplayValue(displayValue + '.');
                }
                break;

            case '+':
            case '-':
            case '*':
            case '/':
                const inputValue = parseFloat(displayValue);
                if (operator && firstOperand !== null && !waitingForSecondOperand) {
                    const result = performCalculation(firstOperand, inputValue, operator);
                    if (result === 'Error') {
                        setDisplayValue('Error');
                        resetCalculator();
                        return;
                    }
                    const formattedResult = formatNumber(result);
                    setDisplayValue(formattedResult);
                    setHistory(prev => [...prev, `${formatNumber(firstOperand)} ${operator} ${formatNumber(inputValue)} = ${formattedResult}`]);
                    setFirstOperand(result);
                } else {
                    setFirstOperand(inputValue);
                }
                setWaitingForSecondOperand(true);
                setOperator(label);
                break;
            
            case '=':
                 if (operator && firstOperand !== null) {
                    const secondOperand = parseFloat(displayValue);
                    const result = performCalculation(firstOperand, secondOperand, operator);
                    
                    if (result === 'Error') {
                        setDisplayValue('Error');
                        resetCalculator();
                        return;
                    }
                    const formattedResult = formatNumber(result);
                    setDisplayValue(formattedResult);
                    setHistory(prev => [...prev, `${formatNumber(firstOperand)} ${operator} ${formatNumber(secondOperand)} = ${formattedResult}`]);
                    
                    setFirstOperand(null);
                    setOperator(null);
                    setWaitingForSecondOperand(true);
                }
                break;
            
            case 'C':
                resetCalculator();
                break;

            case '+/-':
                setDisplayValue(String(parseFloat(displayValue) * -1));
                break;

            case '%':
                setDisplayValue(String(parseFloat(displayValue) / 100));
                setWaitingForSecondOperand(true);
                break;
            
            case 'sin':
            case 'cos':
            case 'tan':
            case 'log':
                const currentValue = parseFloat(displayValue);
                let funcResult: number;
                let historyEntry = '';

                switch (label) {
                    case 'sin':
                        funcResult = Math.sin(currentValue * (Math.PI / 180));
                        historyEntry = `sin(${formatNumber(currentValue)}) = ${formatNumber(funcResult)}`;
                        break;
                    case 'cos':
                        funcResult = Math.cos(currentValue * (Math.PI / 180));
                        historyEntry = `cos(${formatNumber(currentValue)}) = ${formatNumber(funcResult)}`;
                        break;
                    case 'tan':
                        funcResult = Math.tan(currentValue * (Math.PI / 180));
                        historyEntry = `tan(${formatNumber(currentValue)}) = ${formatNumber(funcResult)}`;
                        break;
                    case 'log':
                        if (currentValue <= 0) {
                            setDisplayValue('Error');
                            resetCalculator();
                            return;
                        }
                        funcResult = Math.log10(currentValue);
                        historyEntry = `log(${formatNumber(currentValue)}) = ${formatNumber(funcResult)}`;
                        break;
                    default: return;
                }
                const formattedFuncResult = formatNumber(funcResult);
                setDisplayValue(formattedFuncResult);
                setHistory(prev => [...prev, historyEntry]);
                setWaitingForSecondOperand(true);
                break;
        }
    };

    const getButtonClass = (label: string): string => {
        if (['+', '-', '*', '/', '='].includes(label)) {
            return 'bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white';
        }
        if (['C', '+/-', '%'].includes(label)) {
            return 'bg-slate-500 hover:bg-slate-600 active:bg-slate-700 text-white';
        }
        if (['sin', 'cos', 'tan', 'log'].includes(label)) {
            return 'bg-sky-500 hover:bg-sky-600 active:bg-sky-700 text-white text-xl';
        }
        return 'bg-slate-700 hover:bg-slate-600 active:bg-slate-800 text-white';
    };

    const buttons = [
        ['sin', 'cos', 'tan', 'log'],
        ['C', '+/-', '%', '/'],
        ['7', '8', '9', '*'],
        ['4', '5', '6', '-'],
        ['1', '2', '3', '+'],
    ];

    return (
        <div className="bg-slate-900 min-h-screen text-white p-4 sm:p-6 lg:p-8">
            <BrandLogo />
            <main className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8">
                <div className="lg:col-span-3">
                    <div className="bg-slate-800 rounded-xl shadow-2xl overflow-hidden">
                        <Display value={displayValue} />
                        <div className="p-4">
                            {buttons.map((row, rowIndex) => (
                                <div key={rowIndex} className="grid grid-cols-4 gap-3 mb-3">
                                    {row.map(label => (
                                        <Button
                                            key={label}
                                            label={label}
                                            onClick={handleClick}
                                            className={getButtonClass(label)}
                                        />
                                    ))}
                                </div>
                            ))}
                            <div className="grid grid-cols-4 gap-3">
                                <Button label="0" onClick={handleClick} className={`${getButtonClass('0')} col-span-2`} />
                                <Button label="." onClick={handleClick} className={getButtonClass('.')} />
                                <Button label="=" onClick={handleClick} className={getButtonClass('=')} />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="lg:col-span-2 h-[500px] lg:h-auto">
                    <History entries={history} />
                </div>
            </main>
        </div>
    );
};

export default App;
