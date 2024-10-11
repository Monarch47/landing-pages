// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './List.module.css';

interface ButtonProps {{
    data: Data;
    onClick?: (item: number) => void;
}}

export default function Modal({{ data, onChange }}: ModalProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onSubmit?.(title);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{title}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Open' : 'Select'}}
            </button>
        </div>
    );
}}
