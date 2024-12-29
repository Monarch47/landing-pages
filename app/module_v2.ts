// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Modal.module.css';

interface ModalProps {{
    title: string;
    onClick?: (config: Config) => void;
}}

export default function Modal({{ data, onChange }}: ButtonProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onClick?.(label);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{label}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Open' : 'Select'}}
            </button>
        </div>
    );
}}
