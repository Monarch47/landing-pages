// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Card.module.css';

interface ButtonProps {{
    title: ReactNode;
    onSubmit?: (input: string) => void;
}}

export default function Card({{ content, onSubmit }}: ModalProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onChange?.(data);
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
