import { Button } from 'react-bootstrap'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { fetchFeedsStart } from '@/redux/feedsSlice';
import { fetchRSSTasksStart } from '@/redux/tasksSlice';

const Feedlist = () => {
  const dispatch = useDispatch();
  const { feeds, loading, error } = useSelector((state) => state.feeds);
  const { loading: tasksLoading, error: tasksError } = useSelector((state) => state.tasks);

  useEffect(() => {
    dispatch(fetchFeedsStart());
  }, [dispatch]);

  if (loading || tasksLoading) {
    return <div>Loading...</div>;
  }

  if (error || tasksError) {
    return <div>Error: {error || tasksError}</div>;
  }

  const feedItems = feeds?.data || [];

  return (
    <div style={{ width: '100%' }}>
      <h2>Feeds list</h2>
      {feedItems.length === 0 ? (
        <p>No feeds added yet.</p>
      ) : (
        feedItems.map((feed) => (
          <div
            key={feed.id || feed.url}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              width: '100%',
              alignItems: 'center',
              padding: '10px 20px',
              border: '1px solid #e8e8e8',
              margin: '10px 0',
            }}
          >
            <div style={{ flex: 1, minWidth: 0, overflowWrap: 'anywhere' }}>
              {feed.name} <strong>url:</strong> {feed.url}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
              <Button
                onClick={() => {
                  dispatch(fetchRSSTasksStart(feed.id));
                }}
                style={{ margin: '4px' }}
              >
                Fetch
              </Button>
              <Button disabled title="Not yet implemented" style={{ margin: '4px' }}>
                Schedule
              </Button>
              <Button disabled title="Not yet implemented" style={{ margin: '4px' }}>
                Update
              </Button>
              <Button disabled title="Not yet implemented" style={{ margin: '4px' }}>
                Delete
              </Button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Feedlist