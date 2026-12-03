import { ReactNode } from 'react';

type GridProps = {
    children: ReactNode;
};

export const MyGrid = ({ children }: GridProps) => {
    return (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
            {children}
        </div>
    );
};
