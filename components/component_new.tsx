// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Card.module.css';

interface ModalProps {{
    content: Data;
    onChange?: (value: number) => void;
}}

export default function Modal({{ title, onChange }}: ButtonProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onChange?.(content);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{content}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Open' : 'Open'}}
            </button>
        </div>
    );
}}
