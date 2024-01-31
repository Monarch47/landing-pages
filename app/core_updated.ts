// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './List.module.css';

interface ModalProps {{
    label: string;
    onClick?: (value: Options) => void;
}}

export default function Card({{ content, onChange }}: ButtonProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onClick?.(data);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{label}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Selected' : 'Click me'}}
            </button>
        </div>
    );
}}
