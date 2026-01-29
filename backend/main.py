from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
from collections import defaultdict, deque

app = FastAPI(title="Pipeline Analyzer", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Pipeline(BaseModel):
    nodes: List[Dict[str, Any]]
    edges: List[Dict[str, Any]]

#DAG check function

def check_dag(nodes: List[Dict], edges: List[Dict]) -> bool:
    if not nodes:
        return True
    
    node_ids = {node['id'] for node in nodes if 'id' in node}
    
    if not node_ids:
        return True
    
    adj = defaultdict(list)
    in_degree = {node_id: 0 for node_id in node_ids}
    
    for edge in edges:
        src = edge.get('source')
        dst = edge.get('target')
        
        if src and dst and src in node_ids and dst in node_ids:
            adj[src].append(dst)
            in_degree[dst] += 1
    
    queue = deque([nid for nid, deg in in_degree.items() if deg == 0])
    processed = 0
    
    while queue:
        node = queue.popleft()
        processed += 1
        
        for neighbor in adj[node]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)
    
    return processed == len(node_ids)


@app.get('/')
def read_root():
    return {
        'status': 'ok',
        'message': 'Pipeline Analyzer API',
        'endpoints': {'POST /pipelines/parse': 'Analyze pipeline and check if DAG'}
    }

#Parser endpoint

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: Pipeline):
    try:
        num_nodes = len(pipeline.nodes)
        num_edges = len(pipeline.edges)
        is_dag = check_dag(pipeline.nodes, pipeline.edges)
        
        return {
            "num_nodes": num_nodes,
            "num_edges": num_edges,
            "is_dag": is_dag
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error parsing pipeline: {str(e)}")


# Code for the endpoints

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
