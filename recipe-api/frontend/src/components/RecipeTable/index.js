import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Rating from 'react-rating-stars-component';
import { Drawer, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const API_URL = 'http://localhost:4000/api/recipes';

const RecipeTable = () => {
    const [recipes, setRecipes] = useState([]);
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [total, setTotal] = useState(0);
    const [selected, setSelected] = useState(null);

    useEffect(() => {
        axios.get(`${API_URL}?page=${page}&limit=${limit}`).then(res => {
            setRecipes(res.data.data);
            setTotal(res.data.total);
        });
    }, [page, limit]);


    return (
        <div className="p-4">
            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Title</TableCell>
                            <TableCell>Cuisine</TableCell>
                            <TableCell>Rating</TableCell>
                            <TableCell>Total Time</TableCell>
                            <TableCell>Serves</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {recipes.length === 0 ? (
                            <TableRow><TableCell colSpan={5}>No results found</TableCell></TableRow>
                        ) : (
                            recipes.map(r => (
                                <TableRow key={r.id} onClick={() => setSelected(r)}>
                                    <TableCell>{r.title.length > 30 ? r.title.slice(0, 30) + "..." : r.title}</TableCell>
                                    <TableCell>{r.cuisine}</TableCell>
                                    <TableCell>
                                        <Rating value={r.rating || 0} edit={false} size={20} /> 
                                    </TableCell>
                                    <TableCell>{r.total_time ?? 'N/A'}</TableCell>
                                    <TableCell>{r.serves}</TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
            {/* Drawer for details */}
            <Drawer anchor="right" open={!!selected} onClose={() => setSelected(null)}>
                {selected && (
                    <div className="w-96 p-4">
                        <h2 className="font-bold text-lg">{selected.title}</h2>
                        <p className="text-sm text-gray-500">{selected.cuisine}</p>
                        <p className="mt-2">{selected.description}</p>
                        <p className="mt-2 font-semibold">Total Time: {selected.total_time || "N/A"} mins</p>

                        <details>
                            <summary>More times</summary>
                            <div>Prep: {selected.prep_time || "N/A"}</div>
                            <div>Cook: {selected.cook_time || "N/A"}</div>
                        </details>

                        <h4 className="font-bold mt-4">Nutrients</h4>
                        <table className="w-full text-xs">
                            <tbody>
                                {selected.nutrients && Object.entries(selected.nutrients).map(([k, v]) => (
                                    <tr key={k}><td>{k}</td><td>{v}</td></tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </Drawer>
            {/* Pagination (simplified) */}
            <div className="flex items-center mt-4">
                <button class="bg-blue-500 text-white font-bold py-2 px-4 rounded" disabled={page === 1} onClick={() => setPage(p => p - 1)}>Prev</button>
                <span className="mx-3">Page {page} of {Math.ceil(total / limit)}</span>
                <button class="bg-blue-500 text-white font-bold py-2 px-4 rounded" disabled={page === Math.ceil(total / limit)} onClick={() => setPage(p => p + 1)}>Next</button>
                <select value={limit} onChange={e => setLimit(Number(e.target.value))} className="ml-3">
                    {[10, 15, 20, 30, 40, 50].map(opt =>
                        <option value={opt} key={opt}>{opt}</option>
                    )}
                </select>
            </div>
        </div>
    );
}


export default RecipeTable