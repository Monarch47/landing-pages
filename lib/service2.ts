// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Modal.module.css';

interface ButtonProps {{
    data: ReactNode;
    onChange?: (item: string) => void;
}}

export default function DataList({{ label, onSubmit }}: ButtonProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onChange?.(label);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{title}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Active' : 'Click me'}}
            </button>
        </div>
    );
}}
