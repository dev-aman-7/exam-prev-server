import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../..";
import Player from "./player.model";

// Define the attributes for the PlayerStats model
interface PlayerStatsAttributes {
  id: string;
  playerId: string;
  tournamentId: string;
  matchesPlayed: number;

  // Batting Stats
  runs: number;
  ballsFaced: number;
  highestScore: number;
  battingStrikeRate?: number; // Auto-calculated
  fifties: number;
  hundreds: number;

  // Bowling Stats
  oversBowled: number;
  wickets: number;
  runsConceded: number;
  bowlingEconomy?: number; // Auto-calculated

  // Fielding Stats
  catches: number;
  stumpings: number;
  runOuts: number;

  createdAt?: Date;
  updatedAt?: Date;
}

// Define optional attributes when creating a player stats entry
export interface PlayerStatsCreationAttributes
  extends Optional<
    PlayerStatsAttributes,
    "id" | "battingStrikeRate" | "bowlingEconomy"
  > {}

// Define the PlayerStats class extending Sequelize's Model
class PlayerStats
  extends Model<PlayerStatsAttributes, PlayerStatsCreationAttributes>
  implements PlayerStatsAttributes
{
  public id!: string;
  public playerId!: string;
  public tournamentId!: string;
  public matchesPlayed!: number;

  // Batting Stats
  public runs!: number;
  public ballsFaced!: number;
  public highestScore!: number;
  public battingStrikeRate!: number;
  public fifties!: number;
  public hundreds!: number;

  // Bowling Stats
  public oversBowled!: number;
  public wickets!: number;
  public runsConceded!: number;
  public bowlingEconomy!: number;

  // Fielding Stats
  public catches!: number;
  public stumpings!: number;
  public runOuts!: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

// Initialize the PlayerStats model
PlayerStats.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    playerId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "players",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    tournamentId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "tournaments",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    matchesPlayed: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    // Batting Stats
    runs: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    ballsFaced: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    highestScore: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    battingStrikeRate: {
      type: DataTypes.FLOAT,
      allowNull: true, // Auto-calculated before save
    },
    fifties: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    hundreds: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },

    // Bowling Stats
    oversBowled: {
      type: DataTypes.FLOAT,
      allowNull: false,
      defaultValue: 0.0,
    },
    wickets: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    runsConceded: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    bowlingEconomy: {
      type: DataTypes.FLOAT,
      allowNull: true, // Auto-calculated before save
    },

    // Fielding Stats
    catches: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    stumpings: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    runOuts: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },

    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    modelName: "PlayerStats",
    tableName: "player_stats",
    timestamps: true,
    hooks: {
      beforeSave: async (playerStats) => {
        // Calculate batting strike rate: (runs * 100) / ballsFaced
        if (playerStats.ballsFaced > 0) {
          playerStats.battingStrikeRate = parseFloat(
            ((playerStats.runs * 100) / playerStats.ballsFaced).toFixed(2)
          );
        } else {
          playerStats.battingStrikeRate = 0;
        }

        // Calculate bowling economy: runsConceded / oversBowled
        if (playerStats.oversBowled > 0) {
          playerStats.bowlingEconomy = parseFloat(
            (playerStats.runsConceded / playerStats.oversBowled).toFixed(2)
          );
        } else {
          playerStats.bowlingEconomy = 0;
        }
      },
    },
  }
);

// Define Associations
PlayerStats.belongsTo(Player, { foreignKey: "playerId", as: "player" });
Player.hasMany(PlayerStats, { foreignKey: "playerId", as: "stats" });

export default PlayerStats;
