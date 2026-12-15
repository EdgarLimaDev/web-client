/**
 * edgarlima.dev front client. The frontend part of edgarlima.dev
 * Copyright (C) 2026  Edgar Lima
 * 
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published
 * by the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 * 
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU Affero General Public License for more details.
 * 
 * You should have received a copy of the GNU Affero General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
**/

import type {
	Route,
} from './+types/index';

type Blog = {
	id: number;
	lang: string;
	title: string;
	description: string;
	created_at: number;
};

export default function Page({ loaderData }: Route.ComponentProps)
{
	return (<>
		<title>Blog</title>
		<meta name='description' content=''/>

		<h1>Blog</h1>

		{ loaderData.map((blog, i) =>
		(
			<article key={ i }>
				<h2>{ blog.title }</h2>
				<p>{ blog.description }</p>
				<p>{ new Date(blog.created_at).toISOString().split('T')[0] }</p>
			</article>
		)) }
	</>);
}

export async function loader({ params }: Route.LoaderArgs)
{
	const response = await fetch(`${process.env.VITE_INTERNAL_API}/blogs/${params.lang}`);
	const json = await response.json() as Blog[];

	return json;
}
