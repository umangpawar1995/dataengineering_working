import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const UserManagementTable = ({ users, onUserUpdate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [sortBy, setSortBy] = useState('registrationDate');

  const roleOptions = [
    { value: 'all', label: 'All Roles' },
    { value: 'user', label: 'User' },
    { value: 'moderator', label: 'Moderator' },
    { value: 'admin', label: 'Admin' }
  ];

  const sortOptions = [
    { value: 'registrationDate', label: 'Registration Date' },
    { value: 'lastActive', label: 'Last Active' },
    { value: 'contributions', label: 'Contributions' },
    { value: 'name', label: 'Name' }
  ];

  const filteredUsers = users?.filter(user => {
      const matchesSearch = user?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                           user?.email?.toLowerCase()?.includes(searchTerm?.toLowerCase());
      const matchesRole = filterRole === 'all' || user?.role === filterRole;
      return matchesSearch && matchesRole;
    })?.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a?.name?.localeCompare(b?.name);
        case 'contributions':
          return b?.contributions - a?.contributions;
        case 'lastActive':
          return new Date(b.lastActive) - new Date(a.lastActive);
        default:
          return new Date(b.registrationDate) - new Date(a.registrationDate);
      }
    });

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-success/20 text-success';
      case 'inactive':
        return 'bg-warning/20 text-warning';
      case 'suspended':
        return 'bg-error/20 text-error';
      default:
        return 'bg-muted text-text-secondary';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <h3 className="text-lg font-semibold text-foreground">User Management</h3>
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            <Input
              type="search"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
              className="w-full sm:w-64"
            />
            <Select
              options={roleOptions}
              value={filterRole}
              onChange={setFilterRole}
              className="w-full sm:w-40"
            />
            <Select
              options={sortOptions}
              value={sortBy}
              onChange={setSortBy}
              className="w-full sm:w-40"
            />
          </div>
        </div>
      </div>
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="text-left p-4 text-sm font-medium text-text-secondary">User</th>
              <th className="text-left p-4 text-sm font-medium text-text-secondary">Role</th>
              <th className="text-left p-4 text-sm font-medium text-text-secondary">Status</th>
              <th className="text-left p-4 text-sm font-medium text-text-secondary">Contributions</th>
              <th className="text-left p-4 text-sm font-medium text-text-secondary">Last Active</th>
              <th className="text-left p-4 text-sm font-medium text-text-secondary">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers?.map((user) => (
              <tr key={user?.id} className="border-b border-border hover:bg-muted/50 transition-smooth">
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-primary-foreground">
                        {user?.name?.charAt(0)?.toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{user?.name}</p>
                      <p className="text-sm text-text-secondary">{user?.email}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <span className="px-2 py-1 text-xs font-medium bg-primary/20 text-primary rounded-full capitalize">
                    {user?.role}
                  </span>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${getStatusColor(user?.status)}`}>
                    {user?.status}
                  </span>
                </td>
                <td className="p-4">
                  <div className="text-sm text-foreground">
                    <div>{user?.contributions} total</div>
                    <div className="text-xs text-text-secondary">
                      {user?.questionsSubmitted}Q • {user?.blogPosts}B
                    </div>
                  </div>
                </td>
                <td className="p-4 text-sm text-text-secondary">
                  {formatDate(user?.lastActive)}
                </td>
                <td className="p-4">
                   <div className="flex items-center space-x-2">
                     <Button variant="ghost" size="xs" onClick={() => onUserUpdate(user?.id, { role: user?.role === 'admin' ? 'user' : 'admin' })}>
                       {user?.role === 'admin' ? 'Make User' : 'Make Admin'}
                     </Button>
                     <Button variant="ghost" size="xs" onClick={() => onUserUpdate(user?.id, { is_active: !user?.is_active })}>
                       {user?.is_active ? 'Block' : 'Unblock'}
                     </Button>
                   </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filteredUsers?.length === 0 && (
        <div className="p-8 text-center">
          <Icon name="Users" size={48} className="text-text-secondary mx-auto mb-4" />
          <p className="text-text-secondary">No users found matching your criteria</p>
        </div>
      )}
    </div>
  );
};

export default UserManagementTable;