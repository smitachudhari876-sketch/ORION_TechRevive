import React, { useState } from 'react';

const MOCK_STUDENTS = [
    { id: 1, name: 'Rahul S.', skills: ['React', 'Node.js'], interests: ['Web Dev', 'Hackathons'] },
    { id: 2, name: 'Sneha M.', skills: ['Python', 'AI/ML'], interests: ['Research', 'Robotics'] },
    { id: 3, name: 'John D.', skills: ['Design', 'Figma'], interests: ['UI/UX', 'Mobile Apps'] },
];

const TeammateFinder = () => {
    const [mySkills, setMySkills] = useState('');
    const [myInterests, setMyInterests] = useState('');
    const [matches, setMatches] = useState([]);

    const findMatch = () => {
        const mySkillArr = mySkills.toLowerCase().split(',').map(s => s.trim());
        const myInterestArr = myInterests.toLowerCase().split(',').map(s => s.trim());

        const scored = MOCK_STUDENTS.map(student => {
            let score = 0;
            // Simple keyword matching
            const allTags = [...student.skills, ...student.interests].map(s => s.toLowerCase());

            mySkillArr.forEach(s => { if (allTags.some(t => t.includes(s))) score += 20; });
            myInterestArr.forEach(i => { if (allTags.some(t => t.includes(i))) score += 10; });

            // Normalize to %
            const percentage = Math.min(score, 100);
            return { ...student, score: percentage };
        });

        // Sort by score
        setMatches(scored.sort((a, b) => b.score - a.score));
    };

    return (
        <div className="max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">Find Your Ideal Teammate</h3>

            <div className="bg-white p-6 rounded-xl border border-pink-100 shadow-sm mb-8">
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Your Skills (comma separated)</label>
                    <input
                        type="text"
                        placeholder="e.g. React, Python, Writing"
                        value={mySkills}
                        onChange={e => setMySkills(e.target.value)}
                        className="w-full p-3 border rounded-lg bg-gray-50 focs:ring-2 focus:ring-pink-400 outline-none"
                    />
                </div>
                <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Interests</label>
                    <input
                        type="text"
                        placeholder="e.g. Hackathons, AI, Design"
                        value={myInterests}
                        onChange={e => setMyInterests(e.target.value)}
                        className="w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-pink-400 outline-none"
                    />
                </div>
                <button
                    onClick={findMatch}
                    className="w-full py-3 bg-pink-500 text-white font-bold rounded-lg hover:bg-pink-600 shadow-lg shadow-pink-200"
                >
                    Find Matches
                </button>
            </div>

            {matches.length > 0 && (
                <div className="space-y-4">
                    <h4 className="font-bold text-gray-600 uppercase text-sm tracking-widest">Top Recommendations</h4>
                    {matches.map(match => (
                        <div key={match.id} className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-xl hover:shadow-md transition-all">
                            <div>
                                <h5 className="font-bold text-gray-800 text-lg">{match.name}</h5>
                                <p className="text-xs text-gray-500">{match.skills.join(', ')} • {match.interests.join(', ')}</p>
                            </div>
                            <div className="text-right">
                                <div className={`text-xl font-bold ${match.score > 70 ? 'text-green-500' : match.score > 40 ? 'text-yellow-500' : 'text-gray-400'}`}>
                                    {match.score}%
                                </div>
                                <span className="text-xs text-gray-400">Match</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default TeammateFinder;
