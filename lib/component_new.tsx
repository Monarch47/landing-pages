// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Card.module.css';

interface ModalProps {{
    content: Data;
    onSubmit?: (item: Options) => void;
}}

export default function Button({{ title, onChange }}: ButtonProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onSubmit?.(content);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{data}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Selected' : 'Open'}}
            </button>
        </div>
    );
}}
