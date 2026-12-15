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

import {
	useContext,
} from 'react';

import {
	Links,
	Meta,
	NavLink,
	Outlet,
	Scripts,
} from 'react-router';

import {
	NonceContext,
} from '../../contexts/nonce';

import ANSISkunko from '../../components/ANSISkunko';
import AlexPhrase from '@/components/AlexPhrase';

import Background from '@/components/Background';

import '../main/globals.css';
import style from './error.module.css';


export default function Layout({
	params,
}: {
	params: {
		lang: string;
	};
})
{
	const nonce = useContext(NonceContext);

	return (
		<html lang={ params.lang }>
			<head>
				<meta charSet='utf-8' />
				<meta name='viewport' content='width=device-width, initial-scale=1' />
				<Meta/>
				<Links nonce={ nonce }/>
			</head>
			<body>
				<Background/>
				<main className={ style.main }>
					<Outlet/>
					<NavLink to='/'>edgarlima.dev</NavLink>
				</main>

				<Scripts nonce={ nonce }/>
				<AlexPhrase/>
				<ANSISkunko/>
			</body>
		</html>
	);
}
