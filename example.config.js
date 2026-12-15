/**
 * edgarlima.dev front client. The frontend part of edgarlima.dev
 * Copyright (C) 2024  Edgar Lima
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


module.exports = {
	apps: [{
		name               : 'rs-web-client',
		script             : 'node_modules/next/dist/bin/next',
		args               : `start`,
		max_memory_restart : '150M',
		max_restarts       : 10,
	}],
}
