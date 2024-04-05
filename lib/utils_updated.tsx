// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './List.module.css';

interface ModalProps {{
    data: Data;
    onChange?: (input: number) => void;
}}

export default function Modal({{ data, onChange }}: ButtonProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onChange?.(data);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{title}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Active' : 'Open'}}
            </button>
        </div>
    );
}}
