import React from 'react';

type ButtonProps = {
    onClick: () => void;
    children: React.ReactNode;
    loading: boolean;
    porps?: string;
};

export default function Button({ onClick, children, loading, porps = "" }: ButtonProps) {
    const css = ` ${porps}`
    return (
        <button onClick={onClick} className={'bg-amber-600 text-white p-2 rounded-full border border-amber-800 hover:bg-amber-700 shadow-lg/20 hover:shadow-amber-300 transition-all duration-500 w-full max-w-[300px] cursor-pointer hover:-translate-y-1 flex gap-3 items-center justify-center'}>
            {children}
            {loading &&
                <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin"></div>}
        </button>
    );
}
