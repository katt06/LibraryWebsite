//form pop up side window
import {useState} from 'react';


function NovelForm() {
    const [novel, setNovel] = useState(0);


    return (
        <>
            <div>
                Novel: {novel}
                <button onClick={() => setNovel((prevBook) => prevBook + 1)}>
                    Add</button>

                <h1>Hey girl or boi</h1>
            </div>
        </>
    );
}

export default NovelForm;