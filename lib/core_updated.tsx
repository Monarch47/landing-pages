// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Card.module.css';

interface ModalProps {{
    data: string;
    onChange?: (config: Options) => void;
}}

export default function Card({{ title, onClick }}: CardProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onSubmit?.(data);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{label}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Active' : 'Select'}}
            </button>
        </div>
    );
}}
