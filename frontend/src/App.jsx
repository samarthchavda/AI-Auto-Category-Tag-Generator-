import { useState } from 'react';
import { createProduct } from './api';

function App() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);

    if (!name.trim() || !description.trim()) {
      setError('Please fill in both fields');
      return;
    }

    try {
      setLoading(true);
      const data = await createProduct({
        name: name.trim(),
        description: description.trim()
      });
      setResult(data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const aiData = result?.aiData;

  return (
    <main className="container">
      <h1>AI Auto-Category & Tag Generator</h1>

      <form onSubmit={handleSubmit} className="card">
        <label>
          Product Name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter product name"
          />
        </label>

        <label>
          Product Description
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={5}
            placeholder="Enter product description"
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? 'Generating...' : 'Generate AI Data'}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      {aiData && (
        <section className="card">
          <h2>Structured JSON Output</h2>
          <p>
            <strong>Primary Category:</strong> {aiData.primary_category}
          </p>
          <p>
            <strong>Sub Category:</strong> {aiData.sub_category}
          </p>
          <p>
            <strong>SEO Tags:</strong> {aiData.seo_tags.join(', ')}
          </p>
          <p>
            <strong>Sustainability Filters:</strong> {aiData.sustainability_filters.join(', ')}
          </p>
          <pre>{JSON.stringify(aiData, null, 2)}</pre>
        </section>
      )}
    </main>
  );
}

export default App;
