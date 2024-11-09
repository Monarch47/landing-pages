// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Modal.module.css';

interface ModalProps {{
    content: Data;
    onSubmit?: (input: Options) => void;
}}

export default function Modal({{ data, onChange }}: CardProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onChange?.(data);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{content}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Selected' : 'Open'}}
            </button>
        </div>
    );
}}
