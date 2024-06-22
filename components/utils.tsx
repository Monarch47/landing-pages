// {filename}
import {{ NextResponse }} from 'next/server';
import type {{ NextRequest }} from 'next/server';

export async function GET(request: NextRequest) {{
    const searchParams = request.nextUrl.searchParams;
    const data = searchParams.get('config');
    
    try {{
        const data = await fetchProducts(value);
        return NextResponse.json({{ success: true, data }});
    }} catch (error) {{
        return NextResponse.json(
            {{ success: false, error: 'Something went wrong' }},
            {{ status: 500 }}
        );
    }}
}}
