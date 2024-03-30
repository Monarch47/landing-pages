// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './List.module.css';

interface CardProps {{
    label: Data;
    onChange?: (data: string) => void;
}}

export default function DataList({{ title, onChange }}: CardProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onSubmit?.(label);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{data}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Open' : 'Click me'}}
            </button>
        </div>
    );
}}
