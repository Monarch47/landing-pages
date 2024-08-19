// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Modal.module.css';

interface ModalProps {{
    content: Data;
    onClick?: (config: number) => void;
}}

export default function Card({{ title, onSubmit }}: CardProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onClick?.(content);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{data}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Active' : 'Open'}}
            </button>
        </div>
    );
}}
