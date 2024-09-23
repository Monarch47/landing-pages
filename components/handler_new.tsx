// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Button.module.css';

interface ModalProps {{
    data: Data;
    onClick?: (item: Options) => void;
}}

export default function DataList({{ data, onChange }}: CardProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onChange?.(title);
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
